const users = new Map()

module.exports = {

   createKey(key, limit = 100) {
      users.set(key, {
         key,
         limit,
         usage: 0,
         status: "active"
      })
   },

   getKey(key) {
      return users.get(key)
   },

   useKey(key) {
      const user = users.get(key)
      if (user) user.usage++
   },

   all() {
      return [...users.values()]
   }
}
