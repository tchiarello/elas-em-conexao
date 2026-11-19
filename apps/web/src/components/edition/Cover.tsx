export default function Cover({
  image,
  title,
  imageCover,
}: {
  image: string;
  title: string;
  imageCover?: 'contain' | 'cover';
}) {
  return (
    <div
      className={`rounded-lg overflow-hidden px-6 pt-6 ${imageCover === 'cover' ? 'w-full h-full' : 'md:h-[200px]'}`}>
      <img
        src={image}
        alt={title}
        className={`w-full h-full ${imageCover === 'cover' ? 'object-cover' : 'object-contain'} rounded-lg`}
      />
    </div>
  );
}
