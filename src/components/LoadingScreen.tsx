export default function LoadingScreen() {
  return (
    <div className="fixed inset-0 z-[80] flex flex-col items-center justify-center bg-surface-50">
      <div className="w-10 h-10 border-2 border-surface-200 border-t-brand-600 rounded-lg animate-spin" />
      <p className="mt-4 text-lg font-bold text-surface-900 tracking-tight">
        Vimal
      </p>
    </div>
  );
}
