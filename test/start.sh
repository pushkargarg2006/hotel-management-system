#!/bin/bash

echo "=========================================="
echo "Hotel Management System Startup"
echo "=========================================="
echo ""

# Check if Java is installed
if ! command -v java &> /dev/null
then
    echo "Error: Java is not installed or not in PATH"
    echo "Please install Java 17 or higher"
    exit 1
fi

# Check Java version
JAVA_VERSION=$(java -version 2>&1 | awk -F '"' '/version/ {print $2}' | awk -F '.' '{print $1}')
if [ "$JAVA_VERSION" -lt 17 ]; then
    echo "Error: Java 17 or higher is required"
    echo "Current version: $(java -version 2>&1 | head -n 1)"
    exit 1
fi

# Check if Maven is installed
if ! command -v mvn &> /dev/null
then
    echo "Error: Maven is not installed or not in PATH"
    echo "Please install Maven 3.6 or higher"
    exit 1
fi

echo "Java version: $(java -version 2>&1 | head -n 1)"
echo "Maven version: $(mvn -version 2>&1 | head -n 1)"
echo ""

# Clean and build
echo "Building the project..."

# Use settings.xml only if it exists in the current directory. Passing a bad/missing
# settings file can cause Maven to try invalid repositories or fail plugin resolution.
if [ -f "settings.xml" ]; then
    MVN_SETTINGS_ARGS=("-s" "settings.xml")
else
    MVN_SETTINGS_ARGS=()
fi

# Run Maven with a recommendation for extra debug info if a plugin resolution fails.
mvn clean install -DskipTests "${MVN_SETTINGS_ARGS[@]}"

if [ $? -ne 0 ]; then
    echo ""
    echo "Error: Build failed"
    echo "Common causes:"
    echo " - Network or proxy blocking access to https://repo.maven.apache.org/"
    echo " - A bad or custom settings.xml with incorrect mirrors/proxies"
    echo " - Corrupted local maven cache for plugins"
    echo "Suggested next steps:" 
    echo " 1) Retry with full debug to see the stacktrace: mvn -U -e -X clean install ${MVN_SETTINGS_ARGS[*]}"
    echo " 2) Test network access: curl -I https://repo.maven.apache.org/maven2/"
    echo " 3) If plugin download seems corrupted, remove plugin cache: rm -rf ~/.m2/repository/org/apache/maven/plugins/maven-clean-plugin"
    echo "If you want, paste the full mvn -e -X output here and I can help interpret it."
    exit 1
fi

echo ""
echo "=========================================="
echo "Starting Hotel Management System..."
echo "=========================================="
echo ""
echo "Application will be available at: http://localhost:8080"
echo "H2 Console: http://localhost:8080/h2-console"
echo ""
echo "Default Users:"
echo "  Admin - Username: admin, Password: admin123"
echo "  User1 - Username: user1, Password: user123"
echo "  User2 - Username: user2, Password: user123"
echo ""
echo "Press Ctrl+C to stop the application"
echo "=========================================="
echo ""

# Run the application
mvn spring-boot:run "${MVN_SETTINGS_ARGS[@]}"

