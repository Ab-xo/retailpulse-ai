import { BuildingStoreIcon, PlusIcon, MapPinIcon } from '@heroicons/react/24/outline'

export default function StoresPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-bold text-secondary-900">Stores</h1>
          <p className="text-secondary-500 mt-1">Manage your store locations</p>
        </div>
        <button className="btn-primary flex items-center gap-2">
          <PlusIcon className="w-5 h-5" />
          Add Store
        </button>
      </div>

      <div className="card">
        <div className="card-body">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div className="p-4 border border-secondary-200 rounded-lg">
              <div className="flex items-start gap-3">
                <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center">
                  <BuildingStoreIcon className="w-6 h-6 text-primary-600" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-secondary-900">Main Store</h3>
                  <p className="text-sm text-secondary-500 flex items-center gap-1 mt-1">
                    <MapPinIcon className="w-4 h-4" />
                    123 Main St, City
                  </p>
                  <span className="badge-success mt-2 inline-block">Active</span>
                </div>
              </div>
            </div>

            <div className="p-4 border border-secondary-200 rounded-lg">
              <div className="flex items-start gap-3">
                <div className="w-12 h-12 bg-secondary-100 rounded-xl flex items-center justify-center">
                  <PlusIcon className="w-6 h-6 text-secondary-500" />
                </div>
                <div className="flex-1 text-center py-4">
                  <p className="text-secondary-500">Add your first store</p>
                  <button className="btn-primary mt-3 w-full">Add Store</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}