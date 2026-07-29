const fs = require('fs');
const swagger = require('./swagger-output.json');

const authInfo = {
  '/movies/': {
    post: 'Creates a new movie. Requires GitHub OAuth login (returns 401 if not authenticated).'
  },
  '/movies/{id}': {
    put: 'Updates a movie. Requires GitHub OAuth login (returns 401 if not authenticated).',
    delete: 'Deletes a movie. Requires GitHub OAuth login (returns 401 if not authenticated).'
  },
  '/reviews/': {
    post: 'Creates a new review. Requires GitHub OAuth login (returns 401 if not authenticated).'
  },
  '/reviews/{id}': {
    put: 'Updates a review. Requires GitHub OAuth login (returns 401 if not authenticated).',
    delete: 'Deletes a review. Requires GitHub OAuth login (returns 401 if not authenticated).'
  }
};

for (const [path, methods] of Object.entries(authInfo)) {
  for (const [method, desc] of Object.entries(methods)) {
    if (swagger.paths[path] && swagger.paths[path][method]) {
      swagger.paths[path][method].description = desc;
      swagger.paths[path][method].responses = {
        ...swagger.paths[path][method].responses,
        '401': { description: 'Unauthorized - login required' }
      };
    }
  }
}

fs.writeFileSync('./swagger-output.json', JSON.stringify(swagger, null, 2));
console.log('Descriptions and 401 responses added ✔');
