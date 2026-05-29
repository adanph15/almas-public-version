import { Outlet } from 'react-router-dom';

const SnapLayout = () => {
  return (
    <div className="bg-stone-950 h-screen flex flex-col">
      <main className="flex-1 overflow-y-scroll snap-y snap-mandatory transition-all duration-500 ease-in-out">
        <Outlet />
      </main>
    </div>
  );
};

export default SnapLayout;
