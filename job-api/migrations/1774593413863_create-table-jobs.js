/**
 * @type {import('node-pg-migrate').ColumnDefinitions | undefined}
 */
export const shorthands = undefined;

/**
 * @param pgm {import('node-pg-migrate').MigrationBuilder}
 * @param run {() => void | undefined}
 * @returns {Promise<void> | void}
 */
export const up = (pgm) => {
  pgm.createType(
    'job_type_enum',
    ['full-time', 'part-time', 'contract', 'internship'],
    { ifNotExists: true },
  );
  pgm.createType('experience_level_enum', ['junior', 'mid', 'senior'], {
    ifNotExists: true,
  });
  pgm.createType('location_type_enum', ['onsite', 'remote', 'hybrid'], {
    ifNotExists: true,
  });
  pgm.createType('job_status_enum', ['open', 'closed'], { ifNotExists: true });

  pgm.createTable('jobs', {
    id: {
      type: 'uuid',
      primaryKey: true,
      notNull: true,
    },
    title: {
      type: 'varchar(255)',
      notNull: true,
    },
    company_id: {
      type: 'uuid',
      notNull: true,
      references: 'companies',
      onDelete: 'cascade',
    },
    category_id: {
      type: 'uuid',
      notNull: true,
      references: 'categories',
      onDelete: 'set null',
    },
    description: {
      type: 'text',
      notNull: true,
    },
    job_type: {
      type: 'job_type_enum',
      notNull: true,
    },
    experience_level: {
      type: 'experience_level_enum',
      notNull: true,
    },
    location_type: {
      type: 'location_type_enum',
      notNull: true,
    },
    location_city: {
      type: 'varchar(100)',
      notNull: false,
    },
    salary_min: {
      type: 'integer',
    },
    salary_max: {
      type: 'integer',
    },
    is_salary_visible: {
      type: 'boolean',
      default: true,
    },
    status: {
      type: 'job_status_enum',
      default: 'open',
      notNull: true,
    },
    created_at: {
      type: 'timestamp',
      notNull: true,
      default: pgm.func('current_timestamp'),
    },
    updated_at: {
      type: 'timestamp',
      notNull: true,
      default: pgm.func('current_timestamp'),
    },
  });
};

/**
 * @param pgm {import('node-pg-migrate').MigrationBuilder}
 * @param run {() => void | undefined}
 * @returns {Promise<void> | void}
 */
export const down = (pgm) => {
  pgm.dropTable('jobs');
  pgm.dropType('job_status_enum');
  pgm.dropType('location_type_enum');
  pgm.dropType('experience_level_enum');
  pgm.dropType('job_type_enum');
};
