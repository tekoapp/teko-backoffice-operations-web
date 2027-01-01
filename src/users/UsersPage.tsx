import { RequirePermission, usePermission } from '@konnectere/auth-web';
import {
  Alert,
  AlertDescription,
  Badge,
  Button,
  Card,
  CardContent,
  EmptyState,
  Input,
  Label,
  PageHeader,
  useDebounce,
  useT,
} from '@konnectere/ui';
import { useId, useState } from 'react';
import { QueryState } from '../dashboard/QueryState';
import { operationsMessages } from '../i18n/messages';
import { statusLabel } from '../i18n/status-label';
import { MFA_RESET_PERMISSION, USER_READ_PERMISSION } from '../permissions';
import { SEARCH_MIN, useUserSearch, type UserMatch } from './api';
import { ResetMfaDialog } from './ResetMfaDialog';

function Results({ users, onReset }: { users: UserMatch[]; onReset: (user: UserMatch) => void }) {
  const t = useT(operationsMessages.ns);
  const canReset = usePermission(MFA_RESET_PERMISSION);
  if (users.length === 0) return <EmptyState title={t('users.empty')} />;
  return (
    <ul className="flex flex-col gap-3">
      {users.map((user) => (
        <li key={user.referenceId}>
          <Card>
            <CardContent className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0">
                <p className="font-medium">{`${user.firstName} ${user.lastName}`.trim()}</p>
                <p className="break-all text-sm text-muted-foreground">{user.email}</p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <Badge variant="outline">{statusLabel('user', user.status)}</Badge>
                {canReset && (
                  <Button variant="outline" size="sm" onClick={() => onReset(user)}>
                    {t('users.resetMfa')}
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        </li>
      ))}
    </ul>
  );
}

function Content() {
  const t = useT(operationsMessages.ns);
  const id = useId();
  const [term, setTerm] = useState('');
  const search = useDebounce(term.trim(), 300);
  const query = useUserSearch(search);
  const [target, setTarget] = useState<UserMatch>();
  const [done, setDone] = useState<string>();

  return (
    <div className="flex flex-col gap-6">
      <PageHeader title={t('users.title')} description={t('users.description')} />
      <div className="flex max-w-md flex-col gap-2">
        <Label htmlFor={`${id}-search`}>{t('users.search')}</Label>
        <Input
          id={`${id}-search`}
          type="search"
          value={term}
          maxLength={100}
          onChange={(event) => {
            setTerm(event.target.value);
            setDone(undefined);
          }}
        />
      </div>
      <div role="status">
        {done && (
          <Alert>
            <AlertDescription>{t('mfaReset.done', { email: done })}</AlertDescription>
          </Alert>
        )}
      </div>
      {search.length >= SEARCH_MIN ? (
        <QueryState query={query}>
          {({ data }) => <Results users={data} onReset={setTarget} />}
        </QueryState>
      ) : (
        <p className="text-sm text-muted-foreground">{t('users.hint', { min: SEARCH_MIN })}</p>
      )}
      {target && (
        <ResetMfaDialog
          user={target}
          onClose={(ok) => {
            if (ok) setDone(target.email);
            setTarget(undefined);
          }}
        />
      )}
    </div>
  );
}

/** Búsqueda de usuarios y acciones de soporte sobre su cuenta. */
export function UsersPage() {
  return (
    <RequirePermission permission={USER_READ_PERMISSION}>
      <Content />
    </RequirePermission>
  );
}
