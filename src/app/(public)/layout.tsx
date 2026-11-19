import { AuthShell } from "@/components/shared/auth-shell";

export default function PublicAuthLayout({ children }: LayoutProps<"/">) {
  return <AuthShell>{children}</AuthShell>;
}
