import { Cog6ToothIcon, UserCircleIcon, BuildingOfficeIcon, KeyIcon } from '@heroicons/react/24/outline'

const settingsSections = [
  {
    title: 'General',
    icon: Cog6ToothIcon,
    items: [
      { label: 'Organization Settings', description: 'Name, logo, timezone, currency' },
      { label: 'Store Management', description: 'Add, edit, or deactivate stores' },
      { label: 'Business Hours', description: 'Configure operating hours per store' },
    ],
  },
  {
    title: 'Account',
    icon: UserCircleIcon,
    items: [
      { label: 'Profile', description: 'Name, email, avatar, preferences' },
      { label: 'Security', description: 'Password, two-factor authentication' },
      { label: 'Notifications', description: 'Email and in-app notification preferences' },
    ],
  },
  {
    title: 'Integrations',
    icon: BuildingOfficeIcon,
    items: [
      { label: 'POS Systems', description: 'Connect point-of-sale systems' },
      { label: 'ERP Integration', description: 'Enterprise resource planning connections' },
      { label: 'API Keys', description: 'Manage API access tokens' },
    ],
  },
  {
    title: 'Data',
    icon: KeyIcon,
    items: [
      { label: 'Data Import', description: 'CSV/Excel upload history and templates' },
      { label: 'Data Export', description: 'Scheduled exports and formats' },
      { label: 'Retention Policies', description: 'Data retention and deletion rules' },
    ],
  },
]

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-secondary-900">Settings</h1>
        <p className="text-secondary-500 mt-1">Manage your account and organization preferences</p>
      </div>

      {settingsSections.map((section) => (
        <div key={section.title} className="card">
          <div className="card-header flex items-center gap-3">
            <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center">
              <section.icon className="w-5 h-5 text-primary-600" />
            </div>
            <h2 className="text-lg font-semibold text-secondary-900">{section.title}</h2>
          </div>
          <div className="card-body">
            <div className="space-y-4">
              {section.items.map((item) => (
                <button
                  key={item.label}
                  className="w-full flex items-center justify-between p-4 border border-secondary-200 rounded-lg hover:bg-secondary-50 transition-colors text-left"
                >
                  <div>
                    <p className="font-medium text-secondary-900">{item.label}</p>
                    <p className="text-sm text-secondary-500 mt-0.5">{item.description}</p>
                  </div>
                  <svg className="w-5 h-5 text-secondary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}