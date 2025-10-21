"use client";



type Props = {
  children: React.ReactNode;
  session: any;
};

export default function SessionProviderWrapper({ children, session }: Props) {
  return (
    <SessionProvider session={session}>
      {children}
    </SessionProvider>
  );
}
