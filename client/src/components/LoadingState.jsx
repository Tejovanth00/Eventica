export default function LoadingState({ message = "Loading..." }) {
    return (
        <div className="min-h-screen bg-[#efe9dc] px-4 py-10">
            <div className="mx-auto flex max-w-3xl items-center justify-center gap-3 font-bold text-[#0b4b2d]">
                <span className="h-5 w-5 animate-spin rounded-full border-2 border-[#0b4b2d]/30 border-t-[#f44325]" />
                <span>{message}</span>
            </div>
        </div>
    );
}
