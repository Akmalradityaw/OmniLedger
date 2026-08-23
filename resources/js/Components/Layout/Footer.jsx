export default function Footer() {
    return (
        <footer className="footer footer-center p-4 bg-base-100 text-base-content border-t border-base-300 mt-auto">
            <div>
                <p className="text-sm">
                    &copy; {new Date().getFullYear()} OmniLedger - All rights reserved.
                </p>
                <p className="text-xs text-base-content/40">
                    Powered by OmniLedger v2.0
                </p>
            </div>
        </footer>
    );
}
