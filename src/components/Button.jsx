const Button = ({ children, type = "button", loading = false }) => {
  return (
    <button
      type={type}
      className="auth-button"
      disabled={loading}
    >
      {loading ? (
        <span className="button-loading">
          <span className="loader"></span>
          Processing...
        </span>
      ) : (
        children
      )}
    </button>
  );
};

export default Button;