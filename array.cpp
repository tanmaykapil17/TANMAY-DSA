#include<iostream>
using namespace std;
#include<climits>
int main(){

    //finding minimum element 

    int arr[5]={19,11,7,4,28 };

    int ans= INT_MAX;

    for (int i = 0; i <5; i++)
    {
        if (arr[i]<ans)
        {
            ans=arr[i];
        }
        
    }

    cout<<ans<<endl;

    int array[5]={19,11,7,4,28 };

    int answer= INT_MIN;

    for (int a = 0; a <5; a++)
    {
        if (arr[a]>answer)
        {
           answer= arr[a];
        }
        
    }

    cout<<answer<<endl;

    
    

    
}

