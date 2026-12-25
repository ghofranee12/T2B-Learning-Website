<?php
$hash = '$2y$10$hZSWfuYJTvVkqxeT2lAnWuONwNpDGXlsw/rXSB4KzBsKb2Lze5Ym.';
if (password_verify('t2bcentre', $hash)) {
    echo 'OK - Mot de passe vérifié';
} else {
    echo 'ERREUR - Mauvais mot de passe';
}
?>