import { CubeIcon, BuildingStoreIcon, ChartBarIcon, ArrowTrendingUpIcon } from '@heroicons/react/24/outline'

const stats = [
  { name: 'Total Products', value: '1,234', icon: CubeIcon, color: 'primary' },
  { name: 'Active Stores', value: '5', icon: BuildingStoreIcon, color: 'green' },
  { name: 'Forecast Accuracy', value: '87.3%', icon: ChartBarIcon, color: 'yellow' },
  { name: 'Revenue (30d)', value: '$128,450', icon: ArrowTrendingUpIcon, color: 'blue' },
]

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-secondary-900">Dashboard</h1>
          <p className="text-secondary-500 mt-1">Overview of your retail operations</p>
        </div>
      </div>

      {/* Stats grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.name} className="card">
            <div className="card-body">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-secondary-500">{stat.name}</p>
                  <p className="text-3xl font-bold text-secondary-900 mt-1">{stat.value}</p>
                </div>
                <div className={`w-12 h-12 rounded-xl bg-${stat.color}-100 flex items-center justify-center`}>
                  <stat.icon className={`w-6 h-6 text-${stat.color}-600`} />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Quick actions */}
      <div className="card">
        <div className="card-header">
          <h2 className="text-lg font-semibold text-secondary-900">Quick Actions</h2>
        </div>
        <div className="card-body">
          <div className="flex flex-wrap gap-3">
            <button className="btn-primary">
              <span className="flex items-center gap-2">
                <CubeIcon className="w-5 h-5" />
                Add Product
              </span>
            </button>
            <button className="btn-secondary">
              <span className="flex items-center gap-2">
                <BuildingStoreIcon className="w-5 h-5" />
                Add Store
              </span>
            </button>
            <button className="btn-secondary">
              <span className="flex items-center gap-2">
                <ChartBarIcon className="w-5 h-5" />
                Generate Forecast
              </span>
            </button>
            <button className="btn-secondary">
              <span className="flex items-center gap-2">
                <ArrowTrendingUpIcon className="w-5 h-5" />
                View Reports
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Recent activity placeholder */}
      <div className="card">
        <div className="card-header flex items-center justify-between">
          <h2 className="text-lg font-semibold text-secondary-900">Recent Activity</h2>
          <button className="btn-ghost text-sm">View All</button>
        </div>
        <div className="card-body">
          <div className="text-center py-8 text-secondary-500">
            <ChartBarIcon className="w-12 h-12 mx-auto mb-4 text-secondary-300" />
            <p className="text-lg font-medium">No activity yet</p>
            <p className="text-sm mt-1">Start by adding products and recording sales</p>
          </div>
        </div>
      </div>
    </div>
  )
}