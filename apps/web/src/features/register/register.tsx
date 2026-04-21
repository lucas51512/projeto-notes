import { User } from "lucide-react";
import { Login } from "@repo/ui/Components/login";
import { Register } from "@repo/ui/Components/register";
import { useRegisterViewModel } from "./register.view-model";

export default function RegisterPage() {
  const vm = useRegisterViewModel();
  const { document, form, errors } = vm;

  return (
    <Register.Shell>
      <Login.Header
        brand={<Register.Brand name={document.brandName} onClick={vm.onBrand} />}
        actions={<Register.HelpAction onClick={vm.onHelp} />}
      />

      <Register.Main>
        <form
          onSubmit={vm.onSubmit}
          className="notes:flex notes:w-full notes:max-w-4xl notes:flex-col"
        >
          <Register.SplitCard>
            <Register.HeroPanel>
              <Register.HeroBody>
                <Register.HeroHeading>
                  {document.hero.heading}
                </Register.HeroHeading>
                <Register.HeroDescription>
                  {document.hero.description}
                </Register.HeroDescription>
              </Register.HeroBody>
              <Register.Testimonial
                quote={document.testimonial.quote}
                author={document.testimonial.author}
                role={document.testimonial.role}
                avatarColor={document.testimonial.avatarColor}
              />
            </Register.HeroPanel>

            <Register.FormPanel>
              <Register.FormHeader
                title={document.form.title}
                subtitle={document.form.subtitle}
              />

              <Login.FieldGroup>
                <Login.Field label={document.form.fullNameLabel}>
                  <Login.TextInput
                    type="text"
                    autoComplete="name"
                    placeholder={document.form.fullNamePlaceholder}
                    value={form.fullName}
                    onChange={(event) => vm.onFullNameChange(event.target.value)}
                    trailing={
                      <User className="notes:size-4 notes:text-slate-400" />
                    }
                  />
                  {errors.fullName ? (
                    <span className="notes:text-xs notes:text-red-500">
                      {errors.fullName}
                    </span>
                  ) : null}
                </Login.Field>

                <Login.Field label={document.form.emailLabel}>
                  <Login.TextInput
                    type="email"
                    autoComplete="email"
                    leadingIcon="mail"
                    placeholder={document.form.emailPlaceholder}
                    value={form.email}
                    onChange={(event) => vm.onEmailChange(event.target.value)}
                  />
                  {errors.email ? (
                    <span className="notes:text-xs notes:text-red-500">
                      {errors.email}
                    </span>
                  ) : null}
                </Login.Field>

                <Register.PasswordGrid>
                  <Login.Field label={document.form.passwordLabel}>
                    <Login.PasswordInput
                      autoComplete="new-password"
                      placeholder="••••••••"
                      value={form.password}
                      onChange={(event) =>
                        vm.onPasswordChange(event.target.value)
                      }
                    />
                    {errors.password ? (
                      <span className="notes:text-xs notes:text-red-500">
                        {errors.password}
                      </span>
                    ) : null}
                  </Login.Field>

                  <Login.Field label={document.form.confirmPasswordLabel}>
                    <Login.PasswordInput
                      autoComplete="new-password"
                      placeholder="••••••••"
                      value={form.confirmPassword}
                      onChange={(event) =>
                        vm.onConfirmPasswordChange(event.target.value)
                      }
                    />
                    {errors.confirmPassword ? (
                      <span className="notes:text-xs notes:text-red-500">
                        {errors.confirmPassword}
                      </span>
                    ) : null}
                  </Login.Field>
                </Register.PasswordGrid>
              </Login.FieldGroup>

              <div className="notes:flex notes:flex-col notes:gap-1">
                <Register.TermsAgreement
                  checked={form.acceptedTerms}
                  onChange={vm.onAcceptedTermsChange}
                >
                  {document.form.termsPrefix}{" "}
                  <Register.InlineLink onClick={vm.onOpenTerms}>
                    {document.form.termsLabel}
                  </Register.InlineLink>{" "}
                  {document.form.termsMid}{" "}
                  <Register.InlineLink onClick={vm.onOpenPrivacy}>
                    {document.form.privacyLabel}
                  </Register.InlineLink>
                  .
                </Register.TermsAgreement>
                {errors.acceptedTerms ? (
                  <span className="notes:text-xs notes:text-red-500">
                    {errors.acceptedTerms}
                  </span>
                ) : null}
              </div>

              <Register.SubmitButton
                disabled={!vm.canSubmit || vm.submitting}
              >
                {vm.submitting ? "Creating..." : document.form.submitLabel}
              </Register.SubmitButton>

              <Register.SignInHint
                prefix={document.form.signInPrefix}
                linkLabel={document.form.signInLabel}
                onLink={vm.onGoToSignIn}
              />
            </Register.FormPanel>
          </Register.SplitCard>
        </form>
      </Register.Main>

      <Register.FooterNote>{document.footerNote}</Register.FooterNote>
    </Register.Shell>
  );
}
