import React from "react";

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error("Error caught by ErrorBoundary:", error, errorInfo);
  }

  handleReset = () => {
    this.setState({ hasError: false });
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-red-100 text-red-700">
          <h1 className="text-2xl font-bold mb-2">⚠ Something went wrong!</h1>
          <p className="mb-4">The counter crashed because it reached 5.</p>
          <button
            onClick={this.handleReset}
            className="bg-red-500 text-white px-4 py-2 rounded-lg shadow-md hover:bg-red-600"
          >
            Reset Counter
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
