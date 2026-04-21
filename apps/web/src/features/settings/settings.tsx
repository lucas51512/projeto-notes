import { CircleCheck } from "lucide-react";
import { Settings } from "@repo/ui/Components/settings";
import { useSettingsViewModel } from "./settings.view-model";

export default function SettingsPage() {
  const vm = useSettingsViewModel();
  const { document, form } = vm;

  return (
    <Settings.Shell>
      <Settings.Body>
        <Settings.PageHeader
          title="Settings"
          subtitle="Manage your account preferences and security protocols."
        />

        <Settings.Grid>
          <Settings.MainColumn>
            <Settings.Card>
              <Settings.CardHeader icon="user" title="Account Details" />
              <Settings.FieldGrid>
                <Settings.Field label="Email Address">
                  <Settings.TextInput
                    type="email"
                    value={form.email}
                    onChange={(event) => vm.onEmailChange(event.target.value)}
                    trailing={
                      <CircleCheck className="notes:size-4 notes:text-slate-500" />
                    }
                  />
                </Settings.Field>
                <Settings.Field label="Display Name">
                  <Settings.TextInput
                    type="text"
                    value={form.displayName}
                    onChange={(event) =>
                      vm.onDisplayNameChange(event.target.value)
                    }
                  />
                </Settings.Field>
              </Settings.FieldGrid>
              <Settings.PasswordRow
                meta={document.account.passwordChangedMeta}
                onChangePassword={vm.onChangePassword}
              />
            </Settings.Card>

            <Settings.Card>
              <Settings.CardHeader icon="palette" title="Preferences" />
              <Settings.FieldGrid>
                <Settings.Field label="Theme Selection">
                  <Settings.ThemeGrid>
                    {document.preferences.themes.map((theme) => (
                      <Settings.ThemeTile
                        key={theme.id}
                        option={theme}
                        selected={form.selectedTheme === theme.id}
                        onSelect={vm.onSelectTheme}
                      />
                    ))}
                  </Settings.ThemeGrid>
                </Settings.Field>
                <Settings.Field
                  label="Language"
                  caption={document.preferences.languageCaption}
                >
                  <Settings.Select
                    value={form.languageValue}
                    options={document.preferences.languageOptions}
                    onChange={(event) =>
                      vm.onLanguageChange(event.target.value)
                    }
                  />
                </Settings.Field>
              </Settings.FieldGrid>
            </Settings.Card>
          </Settings.MainColumn>

          <Settings.SidePanel>
            <Settings.Card>
              <Settings.CardHeader icon="bell" title="Notifications" />
              {form.notifications.map((item) => (
                <Settings.NotificationRow
                  key={item.id}
                  item={item}
                  onToggle={vm.onToggleNotification}
                />
              ))}
            </Settings.Card>

            <Settings.Card>
              <Settings.CardHeader icon="shield" title="Security" />
              <Settings.SecurityNotice
                title={document.security.twoFactorTitle}
                description={document.security.twoFactorDescription}
                ctaLabel={document.security.twoFactorCta}
                onCta={vm.onEnable2FA}
              />
              <Settings.RowLink onClick={vm.onActiveSessions}>
                {document.security.activeSessionsLabel}
              </Settings.RowLink>
            </Settings.Card>

            <Settings.ProfileCard
              name={document.profile.name}
              role={document.profile.role}
              avatarColor={document.profile.avatarColor}
              online={document.profile.online}
            >
              <Settings.StatsRow>
                <Settings.StatTile
                  label="Trust"
                  value={document.profile.trustLabel}
                />
                <Settings.StatTile
                  label="Storage"
                  value={document.profile.storageLabel}
                />
              </Settings.StatsRow>
            </Settings.ProfileCard>
          </Settings.SidePanel>
        </Settings.Grid>

        <Settings.FooterBar
          leftLabel={document.lastLoginLabel}
          leftLinkLabel={document.lastLoginLinkLabel}
          onLeftLinkClick={vm.onSeeHistory}
          onDiscard={vm.onDiscard}
          onSave={vm.onSave}
          disabled={!vm.dirty}
        />
      </Settings.Body>
    </Settings.Shell>
  );
}
