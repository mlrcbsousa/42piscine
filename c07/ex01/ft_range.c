#include <stdlib.h>

int	*ft_range(int min, int max)
{
	int	*range;
	int	*buffer;

	if (min >= max)
		return (0);
	range = (int*)malloc(sizeof(min) * (max - min));
	buffer = range;
	while (min < max)
		*buffer++ = min++;
	return (range);
}
