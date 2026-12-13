import Shell from '@/src/next/shell';

export default function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <Shell>{children}</Shell>;
}
