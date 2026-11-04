import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useId, useState, type FormEvent } from 'react';

import { access, CONTACT, type LibraryItem } from '@/shared/content';
import { Button, ButtonLink, cn, ContentRow, Eyebrow, ShortPage, Tag } from '@/shared/design-system';
import { cascade, cascadeItem, duration } from '@/shared/motion/tokens';
import { Link, navigate, useLocation } from '@/shared/router';

import { ChecklistView } from './ChecklistView';
import { ScriptsView } from './ScriptsView';
import { clearSession, readSession, writeSession, type Session } from './session';

type View = 'signIn' | 'sent' | 'expired' | 'empty' | 'library';

/**
 * /access — biblioteca do comprador (telas "access — deslogado / biblioteca / vazia").
 * Estados de demonstração por URL: ?token=demo (link válido), ?token=expired, ?order=pending, ?download=fail.
 * Subpáginas (com sessão): /access/checklist e /access/scripts.
 */
export function AccessPage({ sub }: { sub?: 'checklist' | 'scripts' }) {
  const { search } = useLocation();
  const [, setSignedOut] = useState(0);
  const [sentTo, setSentTo] = useState<string | null>(null);

  const token = search.get('token');
  const pending = search.get('order') === 'pending';

  // Link mágico válido: abre a sessão e tira o token da URL (não fica no histórico).
  useEffect(() => {
    if (token !== 'demo') return;
    writeSession(sentTo ?? readSession()?.email ?? 'casey@example.com');
    navigate('/access', { replace: true });
  }, [token, sentTo]);

  // A sessão é relida a cada render: o link mágico ou o checkout podem tê-la acabado de gravar.
  const current = readSession();
  let view: View = 'signIn';
  if (token === 'expired') view = 'expired';
  else if (pending) view = 'empty';
  else if (current) view = 'library';
  else if (sentTo) view = 'sent';

  if (view === 'library' && sub === 'checklist') return <ChecklistView />;
  if (view === 'library' && sub === 'scripts') return <ScriptsView />;

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={view}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0, transition: { duration: 0.14 } }}
      >
        {view === 'signIn' && <SignIn onSent={setSentTo} />}
        {view === 'sent' && sentTo && <Sent email={sentTo} onBack={() => setSentTo(null)} />}
        {view === 'expired' && <Expired />}
        {view === 'empty' && <Empty />}
        {view === 'library' && current && (
          <Library
            session={current}
            failDownloads={search.get('download') === 'fail'}
            onSignOut={() => {
              clearSession();
              setSentTo(null);
              setSignedOut((n) => n + 1);
            }}
          />
        )}
      </motion.div>
    </AnimatePresence>
  );
}

function SignIn({ onSent }: { onSent: (email: string) => void }) {
  const id = useId();
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [sending, setSending] = useState(false);

  function submit(e: FormEvent) {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      setError(access.signIn.error);
      return;
    }
    setSending(true);
    window.setTimeout(() => onSent(email.trim()), 900);
  }

  return (
    <ShortPage>
      <ShortPage.Item>
        <Eyebrow>{access.eyebrow}</Eyebrow>
      </ShortPage.Item>
      <ShortPage.Item as="h1" className="mt-6 max-w-[64rem] display text-display-l">
        {access.signIn.title}
      </ShortPage.Item>
      <ShortPage.Item>
        <form noValidate onSubmit={submit} className="mt-8 max-w-[35rem]">
          <label htmlFor={id} className="mb-2 block label text-[0.75rem] text-muted">
            {access.signIn.label}
          </label>
          <input
            id={id}
            type="email"
            autoComplete="email"
            inputMode="email"
            placeholder={access.signIn.placeholder}
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setError('');
            }}
            aria-invalid={!!error}
            aria-describedby={error ? `${id}-err` : `${id}-note`}
            disabled={sending}
            className={cn(
              'block min-h-13 w-full border bg-surface px-4 text-body-l placeholder:text-muted focus:shadow-[0_0_0_1px_var(--color-ink)] focus:outline-none focus-visible:outline-4 focus-visible:outline-offset-0 focus-visible:outline-focus',
              error ? 'border-error shadow-[0_0_0_1px_var(--color-error)]' : 'border-ink',
            )}
          />
          <AnimatePresence>
            {error && (
              <motion.p
                id={`${id}-err`}
                className="mt-2 text-body-s text-error"
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: duration.fast }}
              >
                {error}
              </motion.p>
            )}
          </AnimatePresence>
          <Button
            type="submit"
            disabled={sending}
            className="mt-3 w-full disabled:bg-primary-hover disabled:text-on-ink"
          >
            {sending ? (
              <>
                <Spinner />
                {access.signIn.sending}
              </>
            ) : (
              access.signIn.submit
            )}
          </Button>
          <p id={`${id}-note`} className="mt-4 text-body-s text-muted">
            {access.signIn.note}
          </p>
        </form>
      </ShortPage.Item>
    </ShortPage>
  );
}

function Sent({ email, onBack }: { email: string; onBack: () => void }) {
  return (
    <ShortPage>
      <ShortPage.Item>
        <Eyebrow>{access.eyebrow}</Eyebrow>
      </ShortPage.Item>
      <ShortPage.Item className="mt-6">
        <Envelope />
      </ShortPage.Item>
      <ShortPage.Item as="h1" className="mt-6 display text-display-l">
        {access.sent.title}
      </ShortPage.Item>
      <ShortPage.Item as="p" className="mt-5 max-w-[40rem] text-body-l">
        <span role="status">{access.sent.body(email)}</span>
      </ShortPage.Item>
      <ShortPage.Item className="mt-8 flex flex-col gap-3 sm:flex-row">
        <ButtonLink href="/access?token=demo">{access.sent.demo}</ButtonLink>
        <Button variant="secondary" onClick={onBack}>
          {access.sent.resend}
        </Button>
      </ShortPage.Item>
      <ShortPage.Item as="p" className="mt-5 text-body-s text-muted">
        {access.sent.spam}
      </ShortPage.Item>
    </ShortPage>
  );
}

function Expired() {
  return (
    <ShortPage>
      <ShortPage.Item>
        <Eyebrow>{access.eyebrow}</Eyebrow>
      </ShortPage.Item>
      <ShortPage.Item as="h1" className="mt-6 display text-display-l">
        {access.expired.title}
      </ShortPage.Item>
      <ShortPage.Item as="p" className="mt-5 max-w-[40rem] text-body-l">
        {access.expired.body}
      </ShortPage.Item>
      <ShortPage.Item className="mt-8">
        <ButtonLink href="/access">{access.expired.cta}</ButtonLink>
      </ShortPage.Item>
    </ShortPage>
  );
}

/** Biblioteca vazia (pagou há pouco, o webhook ainda não chegou). Nunca mostra erro técnico cru. */
function Empty() {
  const [checking, setChecking] = useState(false);
  function refresh() {
    setChecking(true);
    // Simulação: na nova verificação o webhook do 2thx "chegou" e a biblioteca abre.
    window.setTimeout(() => {
      writeSession(readSession()?.email ?? 'casey@example.com');
      navigate('/access', { replace: true });
    }, 1300);
  }
  return (
    <ShortPage>
      <ShortPage.Item>
        <Eyebrow>{access.eyebrow}</Eyebrow>
      </ShortPage.Item>
      <ShortPage.Item as="h1" className="mt-6 display text-display-l">
        {access.empty.title}
      </ShortPage.Item>
      <ShortPage.Item as="p" className="mt-5 max-w-[46rem] text-body-l">
        {access.empty.body}
      </ShortPage.Item>
      <ShortPage.Item className="mt-6 flex flex-col gap-3 sm:flex-row">
        <Button
          onClick={refresh}
          disabled={checking}
          aria-busy={checking}
          className="disabled:bg-primary-hover disabled:text-on-ink"
        >
          {checking ? (
            <>
              <Spinner />
              {access.empty.checking}
            </>
          ) : (
            access.empty.refresh
          )}
        </Button>
        <Button variant="secondary" onClick={() => (window.location.href = `mailto:${CONTACT}`)}>
          {access.empty.support}
        </Button>
      </ShortPage.Item>
    </ShortPage>
  );
}

function Library({
  session,
  onSignOut,
  failDownloads,
}: {
  session: Session;
  onSignOut: () => void;
  failDownloads: boolean;
}) {
  return (
    <ShortPage className="md:pt-24">
      <motion.div variants={cascadeItem} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <Eyebrow>{access.updated}</Eyebrow>
        <p className="text-body-s text-muted">
          {session.email} ·{' '}
          <button type="button" onClick={onSignOut} className="min-h-11 underline underline-offset-4 hover:text-ink">
            {access.library.signOut}
          </button>
        </p>
      </motion.div>
      <motion.h1 variants={cascadeItem} className="mt-5 display text-display-l">
        {access.library.title}
      </motion.h1>
      <motion.ul variants={cascade} className="mt-4 max-w-[82rem]">
        {access.library.items.map((it) => (
          <motion.li key={it.title} variants={cascadeItem}>
            <ContentRow
              n={it.n}
              title={it.title}
              body={it.sub}
              bonus={it.action === 'listen'}
              hideIndexOnMobile
              tag={<ItemAction item={it} fail={failDownloads} />}
            />
          </motion.li>
        ))}
      </motion.ul>
      <motion.p variants={cascadeItem} className="mt-6 text-body-s text-muted">
        {access.library.changelog}
      </motion.p>
    </ShortPage>
  );
}

/** Ação da linha (DOWNLOAD / OPEN / LISTEN) com estados preparando → pronto, ou "download falhou" (?download=fail). */
function ItemAction({ item, fail }: { item: LibraryItem; fail: boolean }) {
  const [status, setStatus] = useState<'idle' | 'preparing' | 'ready' | 'failed'>('idle');
  const label = access.library.actions[item.action];
  const tagClass =
    'transition-colors duration-(--motion-duration-fast) group-hover:bg-ink group-hover:text-on-ink group-focus-visible:bg-ink group-focus-visible:text-on-ink';

  if (item.href) {
    return (
      <Link
        href={item.href}
        className="group inline-flex min-h-11 items-start focus-visible:outline-none"
        aria-label={`${label}: ${item.title}`}
      >
        <Tag className={cn(tagClass, 'group-focus-visible:outline-4 group-focus-visible:outline-focus')}>{label}</Tag>
      </Link>
    );
  }

  function run() {
    if (status === 'preparing') return;
    setStatus('preparing');
    window.setTimeout(() => setStatus(fail ? 'failed' : 'ready'), 1100);
  }

  const text =
    status === 'preparing'
      ? access.library.preparing
      : status === 'ready'
        ? access.library.ready
        : status === 'failed'
          ? access.library.failed
          : label;

  return (
    <button
      type="button"
      onClick={run}
      aria-label={`${label}: ${item.title}`}
      className="group inline-flex min-h-11 items-start focus-visible:outline-none"
    >
      <span className="sr-only" aria-live="polite">
        {status !== 'idle' ? text : ''}
      </span>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={status}
          aria-hidden
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 6 }}
          transition={{ duration: duration.fast }}
        >
          <Tag
            accent={item.action === 'listen' && status === 'idle'}
            className={cn(
              tagClass,
              'group-focus-visible:outline-4 group-focus-visible:outline-focus',
              status === 'failed' && 'border-error text-error group-hover:bg-error',
              status === 'ready' && 'border-success text-success group-hover:bg-success',
            )}
          >
            {text}
          </Tag>
        </motion.span>
      </AnimatePresence>
    </button>
  );
}

function Spinner() {
  return (
    <motion.span
      aria-hidden
      className="size-4 border-2 border-on-ink/30 border-t-on-ink"
      animate={{ rotate: 360 }}
      transition={{ repeat: Infinity, duration: 0.8, ease: 'linear' }}
    />
  );
}

/** Envelope que se desenha ao confirmar o envio do link (pathLength), com uma tira de marca-texto. */
function Envelope() {
  return (
    <svg aria-hidden viewBox="0 0 96 64" className="h-16 w-24 text-ink">
      <motion.rect
        x="2"
        y="2"
        width="92"
        height="60"
        fill="var(--color-surface)"
        stroke="currentColor"
        strokeWidth="2"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
      />
      <motion.path
        d="M2 2 L48 36 L94 2"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.5, ease: [0.2, 0.8, 0.2, 1], delay: 0.45 }}
      />
      <motion.rect
        x="58"
        y="44"
        width="30"
        height="9"
        fill="var(--color-accent)"
        style={{ originX: 0 }}
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.45, ease: [0.65, 0, 0.35, 1], delay: 0.95 }}
      />
    </svg>
  );
}
