import React from 'react';

interface SchemaInjectorProps {
  data: Record<string, any>;
}

const SchemaInjector: React.FC<SchemaInjectorProps> = ({ data }) => {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
};

export default SchemaInjector;
