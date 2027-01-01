import { ProblemError } from '@konnectere/contracts';
import {
  Alert,
  AlertDescription,
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  Label,
  Textarea,
  useT,
} from '@konnectere/ui';
import { useId, useRef, useState, type FormEvent } from 'react';
import { operationsMessages } from '../i18n/messages';
import { useResetMfa, type UserMatch } from './api';

export const REASON_MIN = 10;
export const REASON_MAX = 500;

/** Muestra el mensaje del backend para errores del pedido; ante un 5xx, uno genérico. */
function ResetError({ error }: { error: unknown }) {
  const t = useT(operationsMessages.ns);
  const detail =
    error instanceof ProblemError && error.status < 500 ? error.problem.detail : undefined;
  return (
    <Alert variant="destructive">
      <AlertDescription>{detail ?? t('mfaReset.error')}</AlertDescription>
    </Alert>
  );
}

export function ResetMfaDialog({
  user,
  onClose,
}: {
  user: UserMatch;
  onClose: (done?: boolean) => void;
}) {
  const t = useT(operationsMessages.ns);
  const id = useId();
  const [reason, setReason] = useState('');
  const [invalid, setInvalid] = useState(false);
  const mutation = useResetMfa(user.referenceId);
  // El estado de la mutación llega en el render siguiente: el candado frena el doble clic.
  const sending = useRef(false);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (sending.current) return;
    const trimmed = reason.trim();
    if (trimmed.length < REASON_MIN || trimmed.length > REASON_MAX) {
      setInvalid(true);
      return;
    }
    sending.current = true;
    mutation.mutate(trimmed, {
      onSuccess: () => onClose(true),
      onError: () => {
        sending.current = false;
      },
    });
  };

  return (
    <Dialog open onOpenChange={(open) => !open && !sending.current && onClose()}>
      <DialogContent>
        <form onSubmit={submit} noValidate className="flex flex-col gap-4">
          <DialogHeader>
            <DialogTitle>{t('mfaReset.title')}</DialogTitle>
            <DialogDescription>
              {t('mfaReset.description', { email: user.email })}
            </DialogDescription>
          </DialogHeader>
          <div className="flex flex-col gap-2">
            <Label htmlFor={`${id}-reason`}>{t('mfaReset.reason')}</Label>
            <Textarea
              id={`${id}-reason`}
              value={reason}
              maxLength={REASON_MAX}
              required
              invalid={invalid}
              aria-invalid={invalid}
              aria-describedby={`${id}-hint`}
              onChange={(event) => {
                setReason(event.target.value);
                setInvalid(false);
              }}
            />
            <p
              id={`${id}-hint`}
              className={invalid ? 'text-sm text-destructive' : 'text-sm text-muted-foreground'}
            >
              {t('mfaReset.reasonHint', { min: REASON_MIN, max: REASON_MAX })}
            </p>
          </div>
          {mutation.isError && <ResetError error={mutation.error} />}
          <DialogFooter>
            <Button variant="outline" disabled={mutation.isPending} onClick={() => onClose()}>
              {t('mfaReset.cancel')}
            </Button>
            <Button type="submit" variant="destructive" loading={mutation.isPending}>
              {t('mfaReset.confirm')}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
