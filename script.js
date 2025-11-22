document.getElementById(my-form).addEventListener(submit, async (e) = {
  e.preventDefault();

  const message = document.getElementById(message).value;

  const res = await fetch(apisend, {
    method POST,
    headers { Content-Type applicationjson },
    body JSON.stringify({ message })
  });

  const data = await res.json();
  alert(data.status === ok  发送成功!  发送失败);
});
