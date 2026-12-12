const MESSAGE = "free us shipping over $90";

// rhode-style: a quiet inset pill above everything, not a scrolling ticker.
export function AnnouncementBar() {
  return (
    <div className="px-3 pt-3 sm:px-4">
      <p className="label-caps rounded-[10px] bg-tile py-2 text-center text-[10px] text-plum/80">
        {MESSAGE}
      </p>
    </div>
  );
}
