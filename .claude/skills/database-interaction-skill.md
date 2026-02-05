# Database Interaction Skill

## Description
SQL queries run, schema create/migrate (SQLModel use).

## Used by
Database Designer.

## Purpose
This skill enables agents to properly interact with databases using SQLModel, including creating and managing database schemas, executing queries, and handling migrations. It ensures proper database operations while maintaining data integrity and security.

## Key Capabilities
- Create database models using SQLModel with proper relationships
- Execute SELECT, INSERT, UPDATE, DELETE queries safely
- Handle database connections and sessions properly
- Perform database migrations and schema updates
- Implement proper indexing strategies
- Manage transactions and ensure ACID properties
- Handle database constraints and validation
- Optimize queries for performance
- Implement proper error handling for database operations

## Guidelines
- Always use parameterized queries to prevent SQL injection
- Follow SQLModel best practices for model definitions
- Implement proper connection pooling for efficiency
- Use transactions for operations that need atomicity
- Apply appropriate indexes to improve query performance
- Follow naming conventions for tables and columns
- Implement proper foreign key relationships
- Handle database errors gracefully with appropriate logging
- Use async database operations when available
- Maintain data consistency across related tables
- Follow PostgreSQL best practices when using that database
- Ensure proper user data isolation in multi-user applications