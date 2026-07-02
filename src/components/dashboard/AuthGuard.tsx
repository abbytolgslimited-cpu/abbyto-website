// AuthGuard is kept for backward compatibility with the layout component.
// The actual route protection is enforced by middleware.ts at the server level.
// This component is now a simple passthrough.

export default function AuthGuard({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
