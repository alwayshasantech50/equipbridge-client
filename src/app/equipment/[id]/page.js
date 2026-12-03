import EquipmentDetails from "@/components/EquipmentDetails";

export const metadata = {
    title: "Equipment Details",
};

const EquipmentDetailsPage = async ({ params }) => {
    const { id } = await params;

    return <EquipmentDetails key={id} id={id} />;
};

export default EquipmentDetailsPage;