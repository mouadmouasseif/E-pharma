"use client ";
export default function UserItem() {
  return (
    <div className="flex items-centre justify-between gap-2 border rounded-[8px] p-2">
      <div className="avatar rounded-full min-h-10 min-w-10 bg-emerald-500 text-white front-[700] flex items-center justify-center">
        <p>MM</p>
      </div>
      <div className="grow">
        <p className="text-[16px] font-bold">mouad Mouasseif</p>
        <p className="text-[12px] text-neutral-500">mouadmouasseif@gmail.com</p>
      </div>
    </div>
  );
}
