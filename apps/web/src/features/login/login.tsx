import { Login } from "@repo/ui/Components/login";
import { useLoginViewModel } from "./login.view-model";

export default function LoginPage() {
  const vm = useLoginViewModel();
  const { document, form, errors } = vm;

  return (
    <Login.Shell>
      <Login.Header
        brand={<Login.Brand name={document.brandName} />}
        actions={document.headerLinks.map((link) => (
          <Login.HeaderLink
            key={link.id}
            onClick={() => vm.onHeaderLink(link.id)}
          >
            {link.label}
          </Login.HeaderLink>
        ))}
      />

      <Login.Main>
        <form
          onSubmit={vm.onSubmit}
          className="notes:flex notes:w-full notes:max-w-md notes:flex-col notes:gap-8"
        >
          <Login.Card>
            <Login.CardHeader
              title={document.title}
              subtitle={document.subtitle}
            />

            <Login.SSOGroup>
              {document.sso.map((provider) => (
                <Login.SSOButton
                  key={provider.id}
                  provider={provider.id}
                  label={provider.label}
                  onClick={() => vm.onSSO(provider.id)}
                />
              ))}
            </Login.SSOGroup>

            <Login.OrDivider label={document.orLabel} />

            <Login.FieldGroup>
              <Login.Field label={document.emailLabel}>
                <Login.TextInput
                  type="email"
                  autoComplete="email"
                  leadingIcon="mail"
                  placeholder={document.emailPlaceholder}
                  value={form.email}
                  onChange={(event) => vm.onEmailChange(event.target.value)}
                />
                {errors.email ? (
                  <span className="notes:text-xs notes:text-red-500">
                    {errors.email}
                  </span>
                ) : null}
              </Login.Field>

              <Login.Field
                label={document.passwordLabel}
                trailing={
                  <Login.LinkButton onClick={vm.onForgotPassword}>
                    {document.forgotPasswordLabel}
                  </Login.LinkButton>
                }
              >
                <Login.PasswordInput
                  autoComplete="current-password"
                  placeholder="••••••••"
                  value={form.password}
                  onChange={(event) => vm.onPasswordChange(event.target.value)}
                />
                {errors.password ? (
                  <span className="notes:text-xs notes:text-red-500">
                    {errors.password}
                  </span>
                ) : null}
              </Login.Field>
            </Login.FieldGroup>

            <Login.Checkbox
              checked={form.keepLoggedIn}
              onChange={vm.onKeepLoggedInChange}
            >
              {document.keepLoggedInLabel}
            </Login.Checkbox>

            <Login.PrimaryButton
              disabled={!vm.canSubmit || vm.submitting}
            >
              {vm.submitting ? "Signing in..." : document.submitLabel}
            </Login.PrimaryButton>

            <Login.SignupHint
              prefix={document.signupPrefix}
              linkLabel={document.signupLinkLabel}
              onLink={vm.onCreateAccount}
            />
          </Login.Card>
        </form>
      </Login.Main>

      <Login.Footer>
        {document.footerLinks.map((link) => (
          <Login.FooterLink
            key={link.id}
            onClick={() => vm.onFooterLink(link.id)}
          >
            {link.label}
          </Login.FooterLink>
        ))}
      </Login.Footer>
    </Login.Shell>
  );
}
