# Install/update backend dependencies (runtime + dev group) from uv.lock
sync:
	@echo "🔄 Syncing all dependencies (including dev group)..."
	cd backend && uv sync

# Run backend and frontend servers
run-backend:
	@echo "🚀 Starting backend server..."
	cd backend && uv run fastapi dev main.py

run-frontend:
	@echo "🚀 Starting frontend server..."
	cd frontend && pnpm run dev

# Format code with ruff (backend + evals)
format:
	@echo "🖨️  Formatting code: Running ruff format"
	cd backend && uv run ruff format . ../evals

# Lint with ruff (backend + evals)
lint:
	@echo "🔍 Linting code: Running ruff check"
	cd backend && uv run ruff check . ../evals

# Auto-fix lint issues with ruff (backend + evals)
fix:
	@echo "🔧 Fixing lint issues: Running ruff check --fix"
	cd backend && uv run ruff check . ../evals --fix

# Static type checking with mypy (backend + evals)
typecheck:
	@echo "🧠 Type-checking: Running mypy"
	cd backend && uv run mypy . ../evals

# Run the test suite (backend tests + evals/tests)
test:
	@echo "🧪 Running tests: pytest"
	cd backend && uv run pytest

# Composite quality gate — used locally and in CI
check: lint typecheck test
