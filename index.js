var count;

if (getSession("isLogin") != 1) {
  alert("您没有登录，你的功德不会被记录");
  document.getElementById("count").innerHTML = "游客已积攒0点功德";
  count = 0;
} else {
  document.getElementById("count").innerHTML =
    getSession("userName") + "已积攒" + getSession("userMuyu") + "点功德";
}

//从PHP中获取一些Session,用来获取登录信息,用户名,用户头像地址,value是指定某一session的名称
function getSession(value) {
  //这个函数写的依托答辩
  if (value === undefined) {
    var request = new XMLHttpRequest();
    var json;
    request.open("get", "../../getSession.php", false);
    request.onreadystatechange = function () {
      if (request.status === 200 && request.readyState === 4) {
        json = JSON.parse(request.responseText);
      }
    };
    request.send(null);
    return json;
  } else {
    var key = "";
    var request = new XMLHttpRequest();
    request.open("get", "../../getSession.php", false);
    request.onreadystatechange = function () {
      if (request.status === 200 && request.readyState === 4) {
        var json = JSON.parse(request.responseText);
        key = json[value];
      }
    };
    request.send(null);
    return key;
  }
}

document.getElementById("muyu").addEventListener("click", function () {
  document.getElementById("muyu").classList.add("muyuAnimate");
  var plus = document.createElement("div");
  plus.classList.add("plus");
  plus.innerHTML = "+1";
  document.getElementById("pluses").appendChild(plus);
  setTimeout(function () {
    document.getElementById("muyu").classList.remove("muyuAnimate");
  }, 300);

  var audio = new Audio("muyu.mp3");
  audio.play();

  if (getSession("isLogin") != 1) {
    count++;
    document.getElementById("count").innerHTML =
      "游客已积攒" + count + "点功德";
  } else {
    var request = new XMLHttpRequest();
    request.open("get", "muyuIncreasement.php");
    request.setRequestHeader(
      "Content-Type",
      "application/x-www-form-urlencoded"
    );
    request.send(null);
    document.getElementById("count").innerHTML =
      getSession("userName") + "已积攒" + getSession("userMuyu") + "点功德";
  }
});
