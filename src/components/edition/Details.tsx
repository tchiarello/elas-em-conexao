export default function Details({
  info,
  title,
  description,
}: {
  info: string;
  title: string;
  description: string;
}) {
  return (
    <>
      <div className="text-pink-600 text-xs font-bold tracking-wide px-6">
        {info}
      </div>

      <h3 className="text-2xl md:text-3xl font-serif font-medium text-blue-600 px-6">
        {title}
      </h3>

      {description && (
        <p className="text-gray-700 text-sm md:text-base flex-grow px-6">
          {description}
        </p>
      )}
    </>
  );
}
