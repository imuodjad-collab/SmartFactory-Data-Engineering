# Smart Factory contributor guide

Current milestone V0.1.0 establishes local development and API connectivity. The future 3D factory will navigate data engineering workspaces. Keep the graphite palette and restrained blue and teal accents. Target Windows 11, i5-7300U, 16 GB RAM and Intel HD 620. Keep idle CPU and network use low.

## Boundaries
React in frontend/src owns presentation. Use strict TypeScript, route through App, keep Fetch and runtime validation in services and public settings in config. FastAPI in backend/app owns processing. Use typed Python, thin api/v1 endpoints, Pydantic schemas, services for domain logic and repositories for persistence. Keep environment settings in core. The three workspaces cover collection and cleaning, storage and modeling, visualization and AI.

Preserve immutable Bronze input. Quarantine rejected records with reasons. Publish validated Silver and business-ready Gold versions through explicit contracts. Plan for lineage, manual approvals, configurable hybrid workflows, idempotent steps, checkpoints and recovery without corrupting valid versions.

## Workflow
From the root use scripts/start-backend.ps1 and scripts/start-frontend.ps1 in separate terminals. Run scripts/run-tests.ps1. See docs/SETUP.md for direct commands and docs/ARCHITECTURE.md for design. Use Ruff and Prettier. Keep the frontend package and lock, backend defaults, env examples, tests and README aligned at release time. Track milestones in docs/ROADMAP.md, decisions in docs/decisions and releases in CHANGELOG.md. Keep real data out of Git.

## Permanent rules
1. Read AGENTS.md before making modifications.
2. Inspect existing code before implementing new functionality.
3. Preserve all previously validated features.
4. Do not rewrite unrelated modules.
5. Work incrementally according to the requested milestone.
6. Do not implement future milestones without explicit instruction.
7. Maintain separation between frontend and backend.
8. Never silently replace functional code with mock behavior.
9. Never introduce fake operational data presented as real.
10. Do not delete user datasets or source files.
11. Avoid unnecessary dependencies.
12. Explain significant architectural decisions.
13. Add tests for new functionality.
14. Run relevant regression tests after modifications.
15. Update documentation and CHANGELOG.md when appropriate.
16. Report implementation limitations honestly.
17. Keep code readable for a Data Engineering student.
18. Use English for source code, identifiers and documentation.
19. Never commit secrets or local credentials.
20. Prioritize data integrity, reproducibility and maintainability.
21. Do not modify the established visual identity without a
    relevant user request.
22. Avoid unnecessary changes to existing APIs and data contracts.
23. Do not push changes to remote repositories without authorization.
24. Maintain compatibility with Windows development.
25. Explain how to manually test each newly implemented feature.
