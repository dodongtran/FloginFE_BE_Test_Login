
@echo off
REM Lightweight mvnw.cmd wrapper: if .mvn\wrapper\maven-wrapper.jar exists use it,
REM otherwise fall back to system mvn.

SET BINDIR=%~dp0
SET WRAPPER_JAR=%BINDIR%.mvn\wrapper\maven-wrapper.jar

IF EXIST "%WRAPPER_JAR%" (
	java -jar "%WRAPPER_JAR%" %*
) ELSE (
	echo maven-wrapper.jar not found, falling back to system mvn
	mvn %*
)
