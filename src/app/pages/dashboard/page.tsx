"use client";
import Card from "@/components/card";
import DashboardHeader from "@/components/title";


import { FaMapMarkerAlt, FaClock, FaCheckCircle, FaUsers, FaSync, FaMap } from "react-icons/fa";


export default function Dashboard() {
    const refreshData = () => {
        console.log("🔄 Atualizando dados...");
      };
    
      const goToMap = () => {
        console.log("🗺️ Ir para o mapa...");
      };
  return ( 
     
     <main>
        <div>
            <DashboardHeader
            title="Dashboard de Fiscalização"
            subtitle="Acompanhe o progresso das fiscalizações em tempo real"
            actions={[
            { label: "Atualizar", icon: <FaSync size={20} />, onClick: refreshData, color: "green" },
            ]}
            />
        {/* Aqui entram os cards e gráficos */}
        </div>
        <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 p-6">
        <Card
            value={1191}
            label="Total de Fiscalização"
            bgColor="from-blue-700"
            icon={<FaMapMarkerAlt />}
            toColor="bg-blue-500"
        />
        <Card
            value={1187}
            label="Pendentes"
            bgColor="from-yellow-700"
            icon={<FaClock />}
            toColor="bg-yellow-500"
        />
        <Card
            value={4}
            label="Fiscalizados"
            bgColor="from-green-700"
            icon={<FaCheckCircle />}
            toColor="bg-green-500"
        />
        <Card
            value={40}
            label="Equipes Ativas"
            bgColor="from-cyan-700"
            icon={<FaUsers />}
            toColor="bg-cyan-500"
        />
    </div>
     </main>
   
  );
}
