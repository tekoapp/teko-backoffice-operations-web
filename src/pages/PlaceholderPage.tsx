import { RequirePermission } from '@konnectere/auth-web';
import { PageHeader, useT } from '@konnectere/ui';
import { operationsMessages } from '../i18n/messages';
import { PAGE_PERMISSION } from '../permissions';

function Content() {
  const t = useT(operationsMessages.ns);
  return <PageHeader title={t('page.title')} description={t('page.description')} />;
}

/** Pantalla provisoria del módulo, protegida por su permiso. */
export function PlaceholderPage() {
  return (
    <RequirePermission permission={PAGE_PERMISSION}>
      <Content />
    </RequirePermission>
  );
}
