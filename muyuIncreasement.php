<?php
header('Content-type: application/json; charset=utf-8');

session_start();

// 连接数据库
require_once '../../databaseConnectConfig.php';

// 创建数据库连接
$conn = new mysqli($dbHost, $dbUser, $dbPass, $dbName);
if ($conn->connect_error) {
        die("{code:'0',msg:" . $conn->connect_error . "}");
}

$id = $_SESSION['id'];

$sql = "UPDATE users SET userMuyu = userMuyu + 1 WHERE id = $id";
$result = mysqli_query($conn, $sql);

$_SESSION['userMuyu'] = $_SESSION['userMuyu'] +1;

$conn->close();