const Container = () => {
  return (
    <div>
      <div className="padding-4 @container m-15 p-5">
        <div className="grid grid-cols-1 gap-4 @sm:grid-cols-2 @lg:grid-cols-4">
          <div className="h-40 bg-blue-400"></div>
          <div className="h-40 bg-green-400"></div>
          <div className="h-40 bg-yellow-400"></div>
          <div className="h-40 bg-red-400"></div>
        </div>
      </div>
      <div>
        <div className="padding-4 @container m-15 p-5">
          <div className="grid grid-cols-4 gap-4 @max-md:grid-cols-1">
            <div className="h-40 bg-blue-400"></div>
            <div className="h-40 bg-green-400"></div>
            <div className="h-40 bg-yellow-400"></div>
            <div className="h-40 bg-red-400"></div>
          </div>
        </div>
      </div>
      <div className="padding-4 @container m-15 p-5">
        <div className="grid grid-cols-4 gap-4 @max-md:grid-cols-1">
          <div className="h-40 bg-gray-400"></div>
          <div className="h-40 bg-green-400 @max-md:hidden"></div>
          <div className="h-40 bg-yellow-400"></div>
          <div className="h-40 bg-red-400"></div>
        </div>
      </div>
      <div className="flex min-h-screen items-center justify-center bg-gray-100 perspective-[1000px]">
        <div className="transform-style-3d flex h-96 w-96 transform items-center justify-center bg-blue-500 text-4xl font-bold text-white transition-transform duration-300 hover:translate-z-[20px] hover:scale-[1.5]">
          3D Scale
        </div>
      </div>
      <div className="m-10 flex justify-center">
        <button className="rounded bg-linear-45 from-blue-500 to-green-500 p-8 text-3xl text-white">
          45 degree gradient
        </button>
      </div>

      <div className="m-10 flex justify-center bg-[color(display-p3_2_4_2)] p-5">
        {" "}
        {/* p3 color palette, better than rgb */}
        <button className="text-cyan size-64 rounded-full bg-conic-180 from-indigo-600 via-indigo-50 to-indigo-600">
          Conic gradient
        </button>
        <button className="size-64 rounded-full bg-radial from-yellow-400">
          Radial gradient
        </button>
      </div>
      <div className="flex min-h-screen items-center justify-center bg-gray-100">
        <ul className="space-y-4 text-center">
          <li className="rounded bg-gray-200 p-4 text-lg not-active:bg-red-500">
            Item 1
          </li>
          <li className="active rounded bg-gray-200 p-4 text-lg">
            Item 2 (Active)
          </li>
          <li className="rounded bg-gray-200 p-4 text-lg not-active:bg-red-500">
            Item 3
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Container;
