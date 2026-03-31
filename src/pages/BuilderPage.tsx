import { MainLayout } from '@/components/layout/MainLayout';
import Canvas from '@/components/builder/Canvas';

export default function BuilderPage() {
  return (
    <MainLayout fullWidth={true}>
      <div className="h-screen">
        <Canvas />
      </div>
    </MainLayout>
  );
}