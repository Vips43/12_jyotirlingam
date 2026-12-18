"use client";

function FetchBtn({ isPending, onClick, data, isError }) {
  return (
    <button
      type="button"
      disabled={isPending}
      onClick={onClick}
      className="btn btn-primary btn-xs"
    >
      {isError ? (
        "Try Again"
      ) : isPending ? (
        <span className="loading loading-spinner loading-xs" />
      ) : data ? (
        "Refresh"
      ) : (
        "Fetch"
      )}
    </button>
  );
}

export default FetchBtn;
