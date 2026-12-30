export default function App() {
  return (
    <div className="min-h-screen bg-stone-100 px-8 py-16 flex flex-col items-start justify-center gap-6">
      <span className="text-xs uppercase tracking-widest text-stone-500">Новый проект</span>
      <h1 className="text-5xl font-semibold text-stone-900">Персональная страница Смелова В В</h1>
      <p className="text-lg text-stone-600 max-w-xl">
        Отредактируйте этот текст на визуальном холсте CMS — изменения попадут прямо в код.
      </p>
      <button className="bg-stone-900 text-white px-6 py-3 rounded">Кнопка действия</button>
    </div>
  );
}