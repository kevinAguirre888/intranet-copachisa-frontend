import { BotonCrear } from "../components/BotonCrear";
import { DropdownFiltros } from "../components/DropdownFiltros";
import { SkeletonTablaObjetivos } from "../components/TablaObjetivos/SkeletonTablaObjetivos";
import { TablaObjetivos } from "../components/TablaObjetivos/TablaObjetivos";
import { useObjetivosEmpleado } from "../hooks/useObjetivos";

export const ObjetivosPage = () => {
  const { objetivos, cargando, error } = useObjetivosEmpleado();

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-4 p-6">
      <div className="flex items-center gap-2">
        <DropdownFiltros /> <BotonCrear />
      </div>

      {cargando && <SkeletonTablaObjetivos />}
      {error && <p className="text-danger">{error}</p>}

      {!cargando && !error && (
        <TablaObjetivos
          objetivos={objetivos}
          onGuardarObjetivo={async () => {}}
          onGuardarTarea={async () => {}}
        />
      )}
    </div>
  );
};
