#include <stdlib.h>

int	*ft_map(int *tab, int length, int (*f)(int))
{
	int	*res;
	int i;

	res = (int*)malloc(sizeof(*tab) * length);
	i = 0;
	while (i++ < length)
		*res++ = f(*tab++);
	return (res - length);
}
