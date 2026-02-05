# File Structure Management Skill

## Description
Monorepo folders create/update (e.g., CLAUDE.md files add).

## Used by
Project Orchestrator.

## Purpose
This skill enables agents to properly manage the file structure and organization of a monorepo project. It ensures consistent directory layouts, proper file placement, and adherence to project conventions across the entire codebase.

## Key Capabilities
- Create new directories and file structures following established patterns
- Update existing folder hierarchies while maintaining compatibility
- Add configuration files to appropriate locations in the project
- Organize files according to functional domains (frontend, backend, specs, etc.)
- Maintain consistent naming conventions across the project
- Understand and implement monorepo best practices
- Update project documentation files (like CLAUDE.md) as needed
- Ensure proper separation of concerns in the file structure

## Guidelines
- Follow established directory conventions for different types of projects
- Maintain clear separation between frontend, backend, and shared code
- Place configuration files in conventional locations
- Use descriptive and consistent naming for directories and files
- Ensure the file structure supports the project's architecture
- Update related configuration files when moving or renaming directories
- Maintain backward compatibility when restructuring existing code
- Document structural changes in appropriate places
- Consider build and deployment implications when structuring files
- Keep related functionality grouped together logically
- Follow platform-specific conventions (e.g., Next.js app directory structure)
- Ensure proper access patterns for shared resources