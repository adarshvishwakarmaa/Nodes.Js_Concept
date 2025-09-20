function userForm(req,resp){
    resp.write(`<form action="/submit" method="post">
      <input type="text" name="name" placeholder="enter name" />
      <input type="password" name="password" placeholder="enter pasword" />
      <input type="email" name="email" placeholder="enter email" />
      <button>Submit</button>
    </form>`)
}
module.exports = userForm;
