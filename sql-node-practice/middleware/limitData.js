
function applyLimit(query, limit, page) {
  if (limit && parseInt(limit, 10) > 0) {
      const offset = (page - 1) * limit; 
    
      return `${query} LIMIT ${parseInt(limit, 10)} OFFSET ${offset}`;
  }
  return query;  
};

module.exports = {
	applyLimit
}