const fs = require('fs');
const swagger = require('./swagger-output.json');

const descriptions = {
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

for (const [path, methods] of Object.entries(descriptions)) {
  for (const [method, desc] of Object.entries(methods)) {
    if (swagger.paths[path] && swagger.paths[path][method]) {
      swagger.paths[path][method].description = desc;
    }
  }
}

fs.writeFileSync('./swagger-output.json', JSON.stringify(swagger, null, 2));
console.log('Descriptions added ✔');
