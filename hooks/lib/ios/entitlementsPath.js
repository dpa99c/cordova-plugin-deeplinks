var path = require('path');
var CORDOVA_IOS_8_MAJOR_VERSION = 8;

module.exports = {
  getProjectDirectory: getProjectDirectory,
  getEntitlementsDirectory: getEntitlementsDirectory,
  getRelativeFilePath: getRelativeFilePath
};

function getProjectDirectory(platformPath, projectName) {
  if (isCordovaIos8OrNewer(platformPath)) {
    var CordovaIOS = require(resolveCordovaIos(platformPath));
    var iosProject = new CordovaIOS('ios', platformPath);
    return iosProject.locations.xcodeCordovaProj;
  }

  return path.join(platformPath, projectName);
}

function getEntitlementsDirectory(platformPath, projectName) {
  var projectDirectory = getProjectDirectory(platformPath, projectName);

  if (isCordovaIos8OrNewer(platformPath)) {
    return projectDirectory;
  }

  return path.join(projectDirectory, 'Resources');
}

function getRelativeFilePath(platformPath, projectName) {
  var fileName = projectName + '.entitlements';
  var filePath = path.join(getEntitlementsDirectory(platformPath, projectName), fileName);

  return path.relative(platformPath, filePath);
}

function isCordovaIos8OrNewer(platformPath) {
  var cordovaIosVersion = require(resolveCordovaIosPackage(platformPath)).version;
  var cordovaIosMajorVersion = parseInt(cordovaIosVersion, 10);

  return cordovaIosMajorVersion >= CORDOVA_IOS_8_MAJOR_VERSION;
}

function resolveCordovaIos(platformPath) {
  return require.resolve('cordova-ios', { paths: [platformPath] });
}

function resolveCordovaIosPackage(platformPath) {
  return require.resolve('cordova-ios/package.json', { paths: [platformPath] });
}