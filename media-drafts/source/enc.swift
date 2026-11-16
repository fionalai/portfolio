import AVFoundation
import AppKit
let a=CommandLine.arguments; let dir=a[1]; let out=URL(fileURLWithPath:a[2]); let br=Int(a[3])!
let files=try! FileManager.default.contentsOfDirectory(atPath:dir).filter{$0.hasSuffix(".png")}.sorted()
func img(_ f:String)->CGImage{let s=CGImageSourceCreateWithURL(URL(fileURLWithPath:dir+"/"+f) as CFURL,nil)!;return CGImageSourceCreateImageAtIndex(s,0,nil)!}
let first=img(files[0]); let w=first.width/2*2, h=first.height/2*2
try? FileManager.default.removeItem(at:out)
let wr=try! AVAssetWriter(outputURL:out,fileType:.mp4)
let inp=AVAssetWriterInput(mediaType:.video,outputSettings:[AVVideoCodecKey:AVVideoCodecType.h264,AVVideoWidthKey:w,AVVideoHeightKey:h,
 AVVideoColorPropertiesKey:[AVVideoColorPrimariesKey:AVVideoColorPrimaries_ITU_R_709_2,AVVideoTransferFunctionKey:AVVideoTransferFunction_ITU_R_709_2,AVVideoYCbCrMatrixKey:AVVideoYCbCrMatrix_ITU_R_709_2],
 AVVideoCompressionPropertiesKey:[AVVideoAverageBitRateKey:br,AVVideoProfileLevelKey:AVVideoProfileLevelH264HighAutoLevel,AVVideoMaxKeyFrameIntervalKey:60]])
inp.expectsMediaDataInRealTime=false
let ad=AVAssetWriterInputPixelBufferAdaptor(assetWriterInput:inp,sourcePixelBufferAttributes:[kCVPixelBufferPixelFormatTypeKey as String:kCVPixelFormatType_32BGRA,kCVPixelBufferWidthKey as String:w,kCVPixelBufferHeightKey as String:h])
wr.add(inp); wr.shouldOptimizeForNetworkUse=true; wr.startWriting(); wr.startSession(atSourceTime:.zero)
let cs=CGColorSpace(name:CGColorSpace.itur_709)!
for (i,f) in files.enumerated(){ autoreleasepool{ while !inp.isReadyForMoreMediaData{usleep(2000)}
 var pb:CVPixelBuffer?; CVPixelBufferPoolCreatePixelBuffer(nil,ad.pixelBufferPool!,&pb); let b=pb!; CVPixelBufferLockBaseAddress(b,[])
 let c=CGContext(data:CVPixelBufferGetBaseAddress(b),width:w,height:h,bitsPerComponent:8,bytesPerRow:CVPixelBufferGetBytesPerRow(b),space:CGColorSpace(name:CGColorSpace.sRGB)!,bitmapInfo:CGImageAlphaInfo.premultipliedFirst.rawValue|CGBitmapInfo.byteOrder32Little.rawValue)!
 c.draw(img(f),in:CGRect(x:0,y:0,width:w,height:h)); CVPixelBufferUnlockBaseAddress(b,[]); ad.append(b,withPresentationTime:CMTime(value:CMTimeValue(i),timescale:30)) } }
inp.markAsFinished(); let sem=DispatchSemaphore(value:0); wr.finishWriting{sem.signal()}; sem.wait()
print(wr.status == .completed ? "ok \(out.lastPathComponent) \(files.count)f \(w)x\(h)" : "FAIL \(String(describing:wr.error))")
