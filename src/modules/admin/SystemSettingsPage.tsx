import { useState, useEffect } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { Loader2, Save, AlertCircle, CheckCircle2 } from 'lucide-react'
import { getSystemSettings, updateSystemSettings } from '@/services/api/admin'

type Settings = Record<string, unknown>

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="bg-white rounded-xl border border-slate-100 shadow-card p-6">
      <h3 className="text-sm font-bold text-slate-700 uppercase tracking-wide mb-4">{title}</h3>
      <div className="grid grid-cols-2 gap-4">{children}</div>
    </div>
  )
}

function Field({
  label, settingKey, type = 'text', hint, settings, onChange,
}: {
  label: string; settingKey: string; type?: string; hint?: string
  settings: Settings; onChange: (k: string, v: unknown) => void
}) {
  return (
    <div>
      <label className="block text-xs font-semibold text-slate-600 mb-1">{label}</label>
      <input
        type={type}
        value={String(settings[settingKey] ?? '')}
        onChange={e => onChange(settingKey, type === 'number' ? Number(e.target.value) : e.target.value)}
        className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      {hint && <p className="mt-1 text-xs text-slate-400">{hint}</p>}
    </div>
  )
}

function SelectField({
  label, settingKey, options, settings, onChange,
}: {
  label: string; settingKey: string; options: { value: string; label: string }[]
  settings: Settings; onChange: (k: string, v: unknown) => void
}) {
  return (
    <div>
      <label className="block text-xs font-semibold text-slate-600 mb-1">{label}</label>
      <select
        value={String(settings[settingKey] ?? '')}
        onChange={e => onChange(settingKey, e.target.value)}
        className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        {options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
    </div>
  )
}

export function SystemSettingsPage() {
  const qc = useQueryClient()
  const { data: serverSettings, isLoading } = useQuery({
    queryKey: ['system-settings'],
    queryFn:  getSystemSettings,
  })

  const [local,   setLocal]   = useState<Settings>({})
  const [saved,   setSaved]   = useState(false)
  const [err,     setErr]     = useState('')

  useEffect(() => {
    if (serverSettings) setLocal(serverSettings)
  }, [serverSettings])

  const change = (key: string, value: unknown) => {
    setSaved(false)
    setLocal(prev => ({ ...prev, [key]: value }))
  }

  const mutation = useMutation({
    mutationFn: () => updateSystemSettings(local),
    onSuccess:  (updated) => {
      qc.setQueryData(['system-settings'], updated)
      setSaved(true)
      setErr('')
    },
    onError: (e: Error) => setErr(e.message),
  })

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-20 text-slate-400">
        <Loader2 size={20} className="animate-spin mr-2" /> Loading settings…
      </div>
    )
  }

  return (
    <div className="space-y-5 max-w-3xl">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-800">System Settings</h2>
          <p className="text-sm text-slate-500 mt-0.5">Runtime configuration stored in the database.</p>
        </div>
        <button
          onClick={() => mutation.mutate()}
          disabled={mutation.isPending}
          className="flex items-center gap-2 px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium disabled:opacity-60 transition-colors"
        >
          {mutation.isPending ? <Loader2 size={14} className="animate-spin" /> : <Save size={14} />}
          Save All
        </button>
      </div>

      {err && (
        <div className="flex items-center gap-2 px-4 py-3 bg-red-50 border border-red-200 rounded-lg text-sm text-red-700">
          <AlertCircle size={15} className="shrink-0" />{err}
        </div>
      )}
      {saved && (
        <div className="flex items-center gap-2 px-4 py-3 bg-green-50 border border-green-200 rounded-lg text-sm text-green-700">
          <CheckCircle2 size={15} className="shrink-0" /> Settings saved successfully.
        </div>
      )}

      {/* SMTP */}
      <Section title="SMTP / Email">
        <Field label="Host"       settingKey="smtp.host"      settings={local} onChange={change} />
        <Field label="Port"       settingKey="smtp.port"      type="number" settings={local} onChange={change} />
        <Field label="Username"   settingKey="smtp.user"      settings={local} onChange={change} />
        <Field label="Password"   settingKey="smtp.pass"      type="password" hint="Leave blank to keep existing" settings={local} onChange={change} />
        <Field label="From Name"  settingKey="smtp.fromName"  settings={local} onChange={change} />
        <Field label="From Email" settingKey="smtp.fromEmail" settings={local} onChange={change} />
      </Section>

      {/* Storage */}
      <Section title="Storage Provider">
        <SelectField
          label="Provider" settingKey="storage.provider" settings={local} onChange={change}
          options={[
            { value: 'cloudinary', label: 'Cloudinary' },
            { value: 's3',         label: 'S3-Compatible' },
          ]}
        />
        <Field label="Cloud Name / Bucket" settingKey="storage.cloudName" settings={local} onChange={change} />
        <Field label="API Key / Access Key" settingKey="storage.apiKey"   settings={local} onChange={change} />
        <Field label="API Secret"           settingKey="storage.apiSecret" type="password" hint="Leave blank to keep existing" settings={local} onChange={change} />
      </Section>

      {/* Rate Limits */}
      <Section title="Rate Limiting">
        <Field label="Window (ms)" settingKey="rateLimit.windowMs" type="number" hint="Default: 900000 (15 min)" settings={local} onChange={change} />
        <Field label="Max Requests per Window" settingKey="rateLimit.max" type="number" hint="Default: 100" settings={local} onChange={change} />
      </Section>

      {/* Branding */}
      <Section title="Branding">
        <Field label="Company Name"  settingKey="branding.companyName"  settings={local} onChange={change} />
        <Field label="Logo URL"      settingKey="branding.logoUrl"      hint="Relative path e.g. /logo.png or absolute URL" settings={local} onChange={change} />
        <Field label="Primary Color" settingKey="branding.primaryColor" hint="Hex e.g. #2563eb" settings={local} onChange={change} />
      </Section>
    </div>
  )
}
