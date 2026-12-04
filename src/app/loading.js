import { LoaderCircle } from "lucide-react";

const Loading = () => {
    return (
        <section
            role="status"
            aria-live="polite"
            className="mx-auto flex min-h-[45vh] max-w-7xl flex-col items-center justify-center px-5 py-16 text-center"
        >
            <span className="flex size-16 items-center justify-center rounded-2xl bg-amber-100 text-amber-700">
                <LoaderCircle
                    size={30}
                    aria-hidden="true"
                    className="animate-spin motion-reduce:animate-none"
                />
            </span>

            <h2 className="mt-6 text-xl font-bold">
                Getting things ready
            </h2>

            <p className="mt-3 text-sm leading-7 text-stone-600">
                Your next EquipBridge page is loading.
            </p>
        </section>
    );
};

export default Loading;