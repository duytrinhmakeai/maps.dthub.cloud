import { memo } from 'react';

export const MenuBar = memo(function MenuBar() {
  return (
    <div className="text-white bg-mb-gray-dark font-sans px-3 flex">
      <div className="font-extrabold flex items-center tracking-wide text-base">
        DTHUB GEOJSON
      </div>
      <div className="flex-grow flex justify-end">
        <div className="h-[42px]"></div>
        <div className="flex items-center tailwind text-xs text-[10px]">
          <div className="hidden md:flex pl-3 border-l border-solid border-gray-700 h-full items-center">
            <a
              className="bg-mb-blue-500 hover:bg-mb-blue-700 hover:text-white text-white text-xs font-bold py-1 px-4 rounded transition-all duration-200"
              href="https://did.danang.dthub.cloud/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Đăng nhập
            </a>
          </div>
        </div>
      </div>
    </div>
  );
});
