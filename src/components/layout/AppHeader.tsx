export const AppHeader = () => {
  return (
    <header className="mb-6 rounded-[28px] border border-line bg-white p-5 shadow-card sm:p-6">
      <div className="flex items-center gap-4">
        <img
          src="/logo.png"
          alt="Leadtrux Budget Tracker logo"
          className="h-18 w-24 rounded-full object-contain shrink-0"
        />

        <div className="min-w-0">
          <h1 className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
            Leadtrux Budget Tracker
          </h1>
          <p className="mt-1 text-sm text-fog sm:text-base">
            Track income, control expenses, and keep your budget sharp.
          </p>
        </div>
      </div>
    </header>
  );
};