type SettingsFieldProps = {
  label: string;
  htmlFor: string;
  error?: string;
  children: React.ReactNode;
};

export const settingsInputClassName =
  "font-roboto w-full rounded-md border bg-gray-100 px-3 py-2 text-sm outline-none dark:bg-gray-950";

export function SettingsField({
  label,
  htmlFor,
  error,
  children,
}: SettingsFieldProps) {
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={htmlFor} className="text-sm font-medium">
        {label}
      </label>
      {children}
      {error && <p className="text-destructive text-xs">{error}</p>}
    </div>
  );
}
