import Counter from "./components/Counter";
import ErrorBoundary from "./components/ErrorBoundary";

export default function App() {
  return (
    <div className="h-full flex items-center justify-center bg-gray-100">
      <ErrorBoundary>
        <Counter />
      </ErrorBoundary>
    </div>
  );
}


