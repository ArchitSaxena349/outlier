import React from 'react';
import { Bell, Shield, Eye, Clock, Mail, Save } from 'lucide-react';

const Preferences: React.FC = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">Preferences</h1>
        <p className="text-slate-500 mt-1">Manage your account settings and preferences</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-xl border border-slate-200 p-6">
            <h2 className="text-lg font-semibold text-slate-800 mb-6">Notification Settings</h2>
            <div className="space-y-4">
              {[
                { title: 'Critical Anomalies', description: 'Get notified immediately for critical issues' },
                { title: 'Performance Alerts', description: 'Notifications for significant performance changes' },
                { title: 'System Updates', description: 'Updates about system maintenance and changes' },
                { title: 'Weekly Reports', description: 'Receive weekly summary reports' },
              ].map((setting) => (
                <div key={setting.title} className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
                  <div>
                    <div className="font-medium text-slate-800">{setting.title}</div>
                    <div className="text-sm text-slate-500">{setting.description}</div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" defaultChecked />
                    <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                  </label>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 p-6">
            <h2 className="text-lg font-semibold text-slate-800 mb-6">Display Settings</h2>
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Time Zone
                </label>
                <select className="w-full border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500">
                  <option>UTC (Coordinated Universal Time)</option>
                  <option>EST (Eastern Standard Time)</option>
                  <option>PST (Pacific Standard Time)</option>
                  <option>GMT (Greenwich Mean Time)</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Date Format
                </label>
                <select className="w-full border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500">
                  <option>MM/DD/YYYY</option>
                  <option>DD/MM/YYYY</option>
                  <option>YYYY-MM-DD</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white rounded-xl border border-slate-200 p-6">
            <h2 className="text-lg font-semibold text-slate-800 mb-6">Quick Settings</h2>
            <div className="space-y-3">
              <button className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-slate-50 transition-colors">
                <div className="p-2 rounded-lg bg-blue-100 text-blue-600">
                  <Bell size={18} />
                </div>
                <span className="font-medium text-slate-700">Notifications</span>
              </button>
              <button className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-slate-50 transition-colors">
                <div className="p-2 rounded-lg bg-emerald-100 text-emerald-600">
                  <Shield size={18} />
                </div>
                <span className="font-medium text-slate-700">Security</span>
              </button>
              <button className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-slate-50 transition-colors">
                <div className="p-2 rounded-lg bg-purple-100 text-purple-600">
                  <Eye size={18} />
                </div>
                <span className="font-medium text-slate-700">Appearance</span>
              </button>
              <button className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-slate-50 transition-colors">
                <div className="p-2 rounded-lg bg-amber-100 text-amber-600">
                  <Clock size={18} />
                </div>
                <span className="font-medium text-slate-700">Time Zone</span>
              </button>
              <button className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-slate-50 transition-colors">
                <div className="p-2 rounded-lg bg-red-100 text-red-600">
                  <Mail size={18} />
                </div>
                <span className="font-medium text-slate-700">Email Settings</span>
              </button>
            </div>
          </div>

          <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white">
            <h3 className="font-semibold mb-2">Need Help?</h3>
            <p className="text-blue-100 text-sm mb-4">
              Our support team is here to help you with any questions about your settings.
            </p>
            <button className="w-full bg-white text-blue-600 font-medium px-4 py-2 rounded-lg hover:bg-blue-50 transition-colors">
              Contact Support
            </button>
          </div>
        </div>
      </div>

      <div className="flex justify-end">
        <button className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
          <Save size={18} />
          <span>Save Changes</span>
        </button>
      </div>
    </div>
  );
};

export default Preferences;