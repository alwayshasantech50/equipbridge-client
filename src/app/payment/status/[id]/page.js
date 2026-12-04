import PaymentStatus from "@/components/PaymentStatus";

export const metadata = {
    title: "Payment status | EquipBridge",
};

const PaymentStatusPage = async ({ params }) => {
    const { id } = await params;

    return <PaymentStatus id={id} />;
};

export default PaymentStatusPage;